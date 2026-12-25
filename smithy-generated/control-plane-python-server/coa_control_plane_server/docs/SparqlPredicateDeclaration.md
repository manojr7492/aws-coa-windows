# SparqlPredicateDeclaration

What the source owner declares about one predicate.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**functional** | **bool** | At most one value per subject. | [optional] 
**inverse_functional** | **bool** | At most one subject per value. | [optional] 
**iri_valued** | **bool** | Its values are IRIs. | [optional] 
**datatypes** | **List[str]** | The literal datatypes (IRIs) its values may have. | [optional] 

## Example

```python
from coa_control_plane_server.models.sparql_predicate_declaration import SparqlPredicateDeclaration

# TODO update the JSON string below
json = "{}"
# create an instance of SparqlPredicateDeclaration from a JSON string
sparql_predicate_declaration_instance = SparqlPredicateDeclaration.from_json(json)
# print the JSON string representation of the object
print(SparqlPredicateDeclaration.to_json())

# convert the object into a dict
sparql_predicate_declaration_dict = sparql_predicate_declaration_instance.to_dict()
# create an instance of SparqlPredicateDeclaration from a dict
sparql_predicate_declaration_from_dict = SparqlPredicateDeclaration.from_dict(sparql_predicate_declaration_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


