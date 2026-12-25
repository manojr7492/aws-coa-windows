# StudioStructuredTerm

A term of the structured-query check.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**iri** | **str** | Term IRI. | 
**label** | **str** | Term label (its IRI tail when it has none). | 
**domain_iri** | **str** | &#x60;unmappedProperties&#x60;: the mapped class the property is listed for: its first mapped domain class by IRI, or, for a relationship none of whose domains is mapped, its first mapped range class. &#x60;removedMappedProperties&#x60;: the class whose TriplesMap mapped it in the version the draft was built on (the first by IRI). | [optional] 
**physical_name** | **str** | &#x60;labelDiffers&#x60;: the table or column name that structured queries keep using. &#x60;removedMappedProperties&#x60;: the column an attribute was read from, when every map of it read the same one. | [optional] 
**tables** | **List[str]** | &#x60;multiTableClasses&#x60;: the tables the class is mapped from, sorted (at most 20). &#x60;removedMappedClasses&#x60;: the tables it was mapped from in the version the draft was built on. A table is its datasource and its full &#x60;rr:tableName&#x60;; each is its dotted name, followed by its datasource id in brackets when another table has that name in another datasource. | [optional] 

## Example

```python
from coa_control_plane_server.models.studio_structured_term import StudioStructuredTerm

# TODO update the JSON string below
json = "{}"
# create an instance of StudioStructuredTerm from a JSON string
studio_structured_term_instance = StudioStructuredTerm.from_json(json)
# print the JSON string representation of the object
print(StudioStructuredTerm.to_json())

# convert the object into a dict
studio_structured_term_dict = studio_structured_term_instance.to_dict()
# create an instance of StudioStructuredTerm from a dict
studio_structured_term_from_dict = StudioStructuredTerm.from_dict(studio_structured_term_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


