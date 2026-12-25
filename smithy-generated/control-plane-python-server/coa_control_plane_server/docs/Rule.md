# Rule

A single Rule definition. `spec` is the opaque per-kind payload (a PropertyConstraint-shaped JSON for constraints, or a rule spec / Turtle for rules); its shape is owned by the Python ConstraintConfig model, not the wire contract, mirroring how ConstraintConfig rides as a Document elsewhere.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**rule_id** | **str** | Stable server-assigned identifier. | 
**name** | **str** | Human-readable, namespace-unique name. | 
**kind** | [**RuleKind**](RuleKind.md) |  | 
**source** | [**RuleSource**](RuleSource.md) |  | 
**status** | [**RuleStatus**](RuleStatus.md) |  | 
**class_uri** | **str** | Ontology class URI this Rule targets (e.g. a :Claim shape). | [optional] 
**var_property** | **str** | Ontology property the Rule applies to (value rules). | [optional] 
**description** | **str** | Human-readable description of what the Rule enforces. | [optional] 
**spec** | **object** | Opaque per-kind spec (PropertyConstraint JSON, or a rule spec). At most 65536 bytes serialized; larger specs are rejected with a 400. | [optional] 
**turtle** | **str** | Raw SHACL Turtle for an advanced hand-authored Rule (optional; merged verbatim into the artifact for this Rule&#39;s kind). | [optional] 
**created_at** | **str** | ISO-8601 creation timestamp (server-assigned). | [optional] 
**updated_at** | **str** | ISO-8601 last-update timestamp (server-assigned). | [optional] 

## Example

```python
from coa_control_plane_server.models.rule import Rule

# TODO update the JSON string below
json = "{}"
# create an instance of Rule from a JSON string
rule_instance = Rule.from_json(json)
# print the JSON string representation of the object
print(Rule.to_json())

# convert the object into a dict
rule_dict = rule_instance.to_dict()
# create an instance of Rule from a dict
rule_from_dict = Rule.from_dict(rule_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


