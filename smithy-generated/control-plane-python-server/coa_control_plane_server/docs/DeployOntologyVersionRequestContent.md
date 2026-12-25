# DeployOntologyVersionRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**acknowledged_breaking_metrics** | **List[str]** | Metric ids from &#x60;GetOntologyVersion.breakingMetrics&#x60; the caller accepts breaking. | [optional] 

## Example

```python
from coa_control_plane_server.models.deploy_ontology_version_request_content import DeployOntologyVersionRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of DeployOntologyVersionRequestContent from a JSON string
deploy_ontology_version_request_content_instance = DeployOntologyVersionRequestContent.from_json(json)
# print the JSON string representation of the object
print(DeployOntologyVersionRequestContent.to_json())

# convert the object into a dict
deploy_ontology_version_request_content_dict = deploy_ontology_version_request_content_instance.to_dict()
# create an instance of DeployOntologyVersionRequestContent from a dict
deploy_ontology_version_request_content_from_dict = DeployOntologyVersionRequestContent.from_dict(deploy_ontology_version_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


